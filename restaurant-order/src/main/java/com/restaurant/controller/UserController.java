package com.restaurant.controller;

import com.restaurant.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService userService;

    /**
     * 用户登录
     */
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> loginData) {
        String username = loginData.get("username");
        String password = loginData.get("password");

        System.out.println("🔐 登录请求: " + username);

        Map<String, Object> result = userService.login(username, password);

        if ((Boolean) result.get("success")) {
            System.out.println("✅ 登录成功: " + username);
        } else {
            System.out.println("❌ 登录失败: " + result.get("message"));
        }

        return result;
    }
}
