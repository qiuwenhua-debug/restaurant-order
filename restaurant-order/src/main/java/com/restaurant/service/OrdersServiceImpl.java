package com.restaurant.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.restaurant.entity.Menu;
import com.restaurant.entity.OrderDetail;
import com.restaurant.entity.Orders;
import com.restaurant.entity.Payment;
import com.restaurant.mapper.MenuMapper;
import com.restaurant.mapper.OrderDetailMapper;
import com.restaurant.mapper.OrdersMapper;
import com.restaurant.mapper.PaymentMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 订单业务实现类
 */
@Service
public class OrdersServiceImpl extends ServiceImpl<OrdersMapper, Orders> implements OrdersService {

    @Autowired
    private OrderDetailMapper orderDetailMapper;

    @Autowired
    private MenuMapper menuMapper;

    @Autowired
    private PaymentMapper paymentMapper;  // 🔑 新增：支付记录 Mapper

    @Override
    @Transactional
    public Integer createOrder(Map<String, Object> orderData) {
        // 1. 创建订单
        Orders order = new Orders();
        order.setTableId((Integer) orderData.get("tableId"));
        order.setOrderTime(LocalDateTime.now());
        order.setStatus("进行中");

        if (orderData.containsKey("remarks")) {
            order.setRemarks((String) orderData.get("remarks"));
        }

        // 2. 获取菜品列表
        @SuppressWarnings("unchecked")
        List<Map<String, Object>> items = (List<Map<String, Object>>) orderData.get("items");
        // 3. 计算总金额
        BigDecimal totalAmount = BigDecimal.ZERO;
        for (Map<String, Object> item : items) {
            Integer menuId = (Integer) item.get("menuId");
            Integer quantity = (Integer) item.get("quantity");

            Menu menu = menuMapper.selectById(menuId);
            BigDecimal itemTotal = menu.getPrice().multiply(new BigDecimal(quantity));
            totalAmount = totalAmount.add(itemTotal);
        }

        order.setTotalAmount(totalAmount);
        this.save(order);


        // 4. 保存订单明细
        for (Map<String, Object> item : items) {
            OrderDetail detail = new OrderDetail();
            detail.setOrderId(order.getOrderId());
            detail.setMenuId((Integer) item.get("menuId"));
            detail.setQuantity((Integer) item.get("quantity"));

            Menu menu = menuMapper.selectById(detail.getMenuId());
            detail.setPrice(menu.getPrice());
            detail.setSubtotal(menu.getPrice().multiply(new BigDecimal(detail.getQuantity())));

            orderDetailMapper.insert(detail);
        }

        return order.getOrderId();
    }

    @Override
    public Map<String, Object> getOrderDetail(Integer orderId) {
        Orders order = this.getById(orderId);

        LambdaQueryWrapper<OrderDetail> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(OrderDetail::getOrderId, orderId);
        List<OrderDetail> details = orderDetailMapper.selectList(wrapper);

        Map<String, Object> result = new HashMap<>();
        result.put("order", order);
        result.put("details", details);

        return result;
    }

    @Override
    public boolean updateOrderStatus(Integer orderId, String status) {
        Orders order = new Orders();
        order.setOrderId(orderId);
        order.setStatus(status);
        return this.updateById(order);
    }

    @Override
    public List<Orders> listByTableId(Integer tableId) {
        LambdaQueryWrapper<Orders> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Orders::getTableId, tableId)
                .orderByDesc(Orders::getOrderTime);
        return this.list(wrapper);
    }

    @Override
    public List<Orders> listOngoingOrders() {
        LambdaQueryWrapper<Orders> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Orders::getStatus, "进行中")
                .orderByDesc(Orders::getOrderTime);
        return this.list(wrapper);
    }

    /**
     * 🔑 新增方法：级联删除订单
     */
    @Override
    @Transactional
    public boolean deleteOrder(Integer orderId) {
        try {
            System.out.println("🗑️ 开始删除订单: " + orderId);

            // 1️⃣ 删除订单明细
            LambdaQueryWrapper<OrderDetail> detailWrapper = new LambdaQueryWrapper<>();
            detailWrapper.eq(OrderDetail::getOrderId, orderId);
            int detailCount = orderDetailMapper.delete(detailWrapper);
            System.out.println("✅ 已删除 " + detailCount + " 条订单明细");

            // 2️⃣ 删除支付记录
            LambdaQueryWrapper<Payment> paymentWrapper = new LambdaQueryWrapper<>();
            paymentWrapper.eq(Payment::getOrderId, orderId);
            int paymentCount = paymentMapper.delete(paymentWrapper);
            if (paymentCount > 0) {
                System.out.println("✅ 已删除 " + paymentCount + " 条支付记录");
            }

            // 3️⃣ 删除订单主表
            boolean result = this.removeById(orderId);
            System.out.println("✅ 订单删除" + (result ? "成功" : "失败"));

            return result;

        } catch (Exception e) {
            System.err.println("❌ 删除订单失败: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("删除订单失败: " + e.getMessage());
        }
    }
}
