package com.restaurant.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.restaurant.entity.Menu;

import java.util.List;

/**
 * 菜品业务接口
 */
public interface MenuService extends IService<Menu> {
    
    /**
     * 根据分类获取菜品列表
     */
    List<Menu> listByCategory(String category);
    
    /**
     * 获取所有上架菜品
     */
    List<Menu> listAvailable();
    
    /**
     * 更新菜品状态
     */
    boolean updateStatus(Integer menuId, String status);
    
    /**
     * 获取所有分类
     */
    List<String> listCategories();
}
