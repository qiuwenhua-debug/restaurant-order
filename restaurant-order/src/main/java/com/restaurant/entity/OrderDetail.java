package com.restaurant.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 订单明细实体类
 */
@Data
@TableName("order_detail")
public class OrderDetail {
    
    @TableId(type = IdType.AUTO)
    private Integer detailId;
    
    private Integer orderId;
    
    private Integer menuId;
    
    private Integer quantity;
    
    private BigDecimal price;
    
    private BigDecimal subtotal;
    
    private LocalDateTime createdAt;
}
