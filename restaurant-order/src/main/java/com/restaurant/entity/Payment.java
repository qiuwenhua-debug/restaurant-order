package com.restaurant.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 支付实体类
 */
@Data
@TableName("payment")
public class Payment {
    
    @TableId(type = IdType.AUTO)
    private Integer paymentId;
    
    private Integer orderId;
    
    private String paymentMethod;  // 现金、微信、支付宝、银行卡
    
    private BigDecimal amount;
    
    private LocalDateTime paymentTime;
    
    private String status;  // 待支付、已支付、已退款
    
    private LocalDateTime createdAt;
}
