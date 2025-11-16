package com.restaurant.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.restaurant.entity.Orders;

import java.util.List;
import java.util.Map;

/**
 * 订单业务接口
 */
public interface OrdersService extends IService<Orders> {

    /**
     * 创建订单（包含订单明细）
     * @param orderData 订单数据（包含桌号、菜品列表等）
     * @return 订单ID
     */
    Integer createOrder(Map<String, Object> orderData);

    /**
     * 获取订单详情（包含订单明细和菜品信息）
     */
    Map<String, Object> getOrderDetail(Integer orderId);

    /**
     * 更新订单状态
     */
    boolean updateOrderStatus(Integer orderId, String status);

    /**
     * 根据餐桌ID获取订单列表
     */
    List<Orders> listByTableId(Integer tableId);

    /**
     * 获取所有进行中的订单
     */
    List<Orders> listOngoingOrders();

    /**
     * 🔑 级联删除订单（同时删除订单明细和支付记录）
     */
    boolean deleteOrder(Integer orderId);
}
