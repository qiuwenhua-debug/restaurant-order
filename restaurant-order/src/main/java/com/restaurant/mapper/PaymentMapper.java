package com.restaurant.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.restaurant.entity.Payment;
import org.apache.ibatis.annotations.Mapper;  // ← 确保有这个导入

@Mapper  // ← 确保有这个注解
public interface PaymentMapper extends BaseMapper<Payment> {
}
