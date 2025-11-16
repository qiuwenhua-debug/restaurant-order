package com.restaurant.controller;

import com.restaurant.entity.Orders;
import com.restaurant.service.OrdersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * 订单管理接口
 */
@RestController
@RequestMapping("/order")
public class OrdersController {

    @Autowired
    private OrdersService ordersService;

    @PostMapping
    public Integer createOrder(@RequestBody Map<String, Object> orderData) {
        return ordersService.createOrder(orderData);
    }

    @GetMapping("/{id}")
    public Map<String, Object> getOrderDetail(@PathVariable Integer id) {
        return ordersService.getOrderDetail(id);
    }

    @GetMapping("/list")
    public List<Orders> list() {
        return ordersService.list();
    }

    @GetMapping("/ongoing")
    public List<Orders> listOngoing() {
        return ordersService.listOngoingOrders();
    }

    @GetMapping("/table/{tableId}")
    public List<Orders> listByTable(@PathVariable Integer tableId) {
        return ordersService.listByTableId(tableId);
    }

    @PutMapping("/status")
    public boolean updateStatus(@RequestParam Integer orderId,
                                @RequestParam String status) {
        return ordersService.updateOrderStatus(orderId, status);
    }

    /**
     * 🔑 修改这里：调用级联删除方法
     */
    @DeleteMapping("/{id}")
    public boolean delete(@PathVariable Integer id) {
        return ordersService.deleteOrder(id);  // ← 改这一行
    }
}
