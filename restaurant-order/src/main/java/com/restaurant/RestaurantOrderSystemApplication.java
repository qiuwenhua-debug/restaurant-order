package com.restaurant;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * 餐厅点餐系统主启动类
 */
@SpringBootApplication
@MapperScan("com.restaurant.mapper")
public class RestaurantOrderSystemApplication {

    public static void main(String[] args) {
        SpringApplication.run(RestaurantOrderSystemApplication.class, args);
        System.out.println("========================================");
        System.out.println("访问地址：http://localhost:8080/index.html");
        System.out.println("========================================");
    }
}
