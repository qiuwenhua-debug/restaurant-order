package com.restaurant.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.restaurant.entity.Orders;
import com.restaurant.entity.Payment;
import com.restaurant.mapper.OrdersMapper;
import com.restaurant.mapper.PaymentMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

/**
 * 支付业务实现类
 */
@Service
public class PaymentServiceImpl extends ServiceImpl<PaymentMapper, Payment> implements PaymentService {

    @Autowired
    private OrdersMapper ordersMapper;

    @Override
    @Transactional
    public Integer createPayment(Integer orderId, String paymentMethod) {
        Orders order = ordersMapper.selectById(orderId);
        
        Payment payment = new Payment();
        payment.setOrderId(orderId);
        payment.setPaymentMethod(paymentMethod);
        payment.setAmount(order.getTotalAmount());
        payment.setPaymentTime(LocalDateTime.now());
        payment.setStatus("已支付");
        
        this.save(payment);
        
        Orders updateOrder = new Orders();
        updateOrder.setOrderId(orderId);
        updateOrder.setStatus("已完成");
        ordersMapper.updateById(updateOrder);
        
        return payment.getPaymentId();
    }

    @Override
    public Payment getByOrderId(Integer orderId) {
        LambdaQueryWrapper<Payment> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Payment::getOrderId, orderId);
        return this.getOne(wrapper);
    }

    @Override
    public boolean updatePaymentStatus(Integer paymentId, String status) {
        Payment payment = new Payment();
        payment.setPaymentId(paymentId);
        payment.setStatus(status);
        return this.updateById(payment);  // ← 这里补全了！
    }
}
