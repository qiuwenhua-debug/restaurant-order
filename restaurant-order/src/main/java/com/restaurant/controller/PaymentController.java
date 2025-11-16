package com.restaurant.controller;

import com.restaurant.entity.Payment;
import com.restaurant.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 支付管理接口
 */
@RestController
@RequestMapping("/payment")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    /**
     * 查询所有支付记录
     */
    @GetMapping("/list")
    public List<Payment> list() {
        return paymentService.list();
    }

    /**
     * 根据支付ID获取支付信息
     */
    @GetMapping("/{id}")
    public Payment getById(@PathVariable Integer id) {
        return paymentService.getById(id);
    }

    /**
     * 根据订单ID获取支付信息
     */
    @GetMapping("/order/{orderId}")
    public Payment getByOrderId(@PathVariable Integer orderId) {
        return paymentService.getByOrderId(orderId);
    }

    /**
     * 创建支付（结账）
     */
    @PostMapping("/create")
    public Integer createPayment(@RequestBody Payment payment) {
        return paymentService.createPayment(
                payment.getOrderId(),
                payment.getPaymentMethod()
        );
    }

    /**
     * 更新支付状态
     */
    @PutMapping("/status")
    public boolean updateStatus(@RequestParam Integer paymentId,
                                @RequestParam String status) {
        return paymentService.updatePaymentStatus(paymentId, status);
    }
}
