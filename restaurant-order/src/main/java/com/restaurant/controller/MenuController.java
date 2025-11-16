package com.restaurant.controller;

import com.restaurant.entity.Menu;
import com.restaurant.service.MenuService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 菜品管理接口
 */
@RestController
@RequestMapping("/menu")
public class MenuController {

    @Autowired
    private MenuService menuService;

    /**
     * 获取所有菜品
     */
    @GetMapping("/list")
    public List<Menu> list() {
        return menuService.list();
    }

    /**
     * 获取所有上架菜品
     */
    @GetMapping("/available")
    public List<Menu> listAvailable() {
        return menuService.listAvailable();
    }

    /**
     * 根据分类获取菜品
     */
    @GetMapping("/category/{category}")
    public List<Menu> listByCategory(@PathVariable String category) {
        return menuService.listByCategory(category);
    }

    /**
     * 获取所有分类
     */
    @GetMapping("/categories")
    public List<String> listCategories() {
        return menuService.listCategories();
    }

    /**
     * 根据ID获取菜品
     */
    @GetMapping("/{id}")
    public Menu getById(@PathVariable Integer id) {
        return menuService.getById(id);
    }

    /**
     * 添加菜品
     */
    @PostMapping("/add")  // ← 修改了这里
    public boolean add(@RequestBody Menu menu) {
        return menuService.save(menu);
    }

    /**
     * 更新菜品
     */
    @PutMapping("/update")  // ← 修改了这里
    public boolean update(@RequestBody Menu menu) {
        return menuService.updateById(menu);
    }

    /**
     * 更新菜品状态（上架/下架）
     */
    @PutMapping("/status")
    public boolean updateStatus(@RequestParam Integer menuId,
                                @RequestParam String status) {
        return menuService.updateStatus(menuId, status);
    }

    /**
     * 删除菜品
     */
    @DeleteMapping("/{id}")
    public boolean delete(@PathVariable Integer id) {
        return menuService.removeById(id);
    }
}
