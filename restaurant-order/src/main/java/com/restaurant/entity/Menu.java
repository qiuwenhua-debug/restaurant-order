package com.restaurant.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 菜品实体类
 */
@Data
@TableName("menu")
public class Menu {
    
    @TableId(type = IdType.AUTO)
    private Integer menuId;
    
    private String menuName;
    
    private String category;
    
    private BigDecimal price;
    
    private String description;
    
    private String imageUrl;
    
    private String status;  // 上架、下架
    
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
}
