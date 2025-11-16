package com.restaurant.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.restaurant.entity.User;

import java.util.Map;

public interface UserService extends IService<User> {

    /**
     * 用户登录
     */
    Map<String, Object> login(String username, String password);
}
