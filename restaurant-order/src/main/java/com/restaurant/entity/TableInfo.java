package com.restaurant.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 餐桌实体类
 */
@Data
@TableName("table_info")
public class TableInfo {
    
    @TableId(type = IdType.AUTO)
    private Integer tableId;
    
    private String tableNumber;
    
    private Integer seatCount;
    
    private String status;  // 空闲、占用、预订
    
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
}
