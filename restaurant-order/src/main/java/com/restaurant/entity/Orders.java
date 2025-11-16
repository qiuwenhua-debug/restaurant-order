package com.restaurant.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 订单实体类
 */
@Data
@TableName("orders")
public class Orders {
    
    @TableId(type = IdType.AUTO)
    private Integer orderId;
    
    private Integer tableId;
    
    private LocalDateTime orderTime;
    
    private BigDecimal totalAmount;
    
    private String status;  // 进行中、已完成、已取消
    
    private String remarks;
    
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
}
