package com.restaurant.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.restaurant.entity.Payment;

/**
 * 支付业务接口
 */
public interface PaymentService extends IService<Payment> {
    
    /**
     * 创建支付记录
     */
    Integer createPayment(Integer orderId, String paymentMethod);
    
    /**
     * 根据订单ID获取支付信息
     */
    Payment getByOrderId(Integer orderId);
    
    /**
     * 更新支付状态
     */
    boolean updatePaymentStatus(Integer paymentId, String status);
}
