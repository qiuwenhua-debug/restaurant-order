package com.restaurant.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.restaurant.entity.Menu;
import com.restaurant.mapper.MenuMapper;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 菜品业务实现类
 */
@Service
public class MenuServiceImpl extends ServiceImpl<MenuMapper, Menu> implements MenuService {

    @Override
    public List<Menu> listByCategory(String category) {
        LambdaQueryWrapper<Menu> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Menu::getCategory, category)
                .eq(Menu::getStatus, "上架");
        return this.list(wrapper);
    }

    @Override
    public List<Menu> listAvailable() {
        LambdaQueryWrapper<Menu> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Menu::getStatus, "上架");
        return this.list(wrapper);
    }

    @Override
    public boolean updateStatus(Integer menuId, String status) {
        Menu menu = new Menu();
        menu.setMenuId(menuId);
        menu.setStatus(status);
        return this.updateById(menu);
    }

    @Override
    public List<String> listCategories() {
        // 调用 Mapper 的自定义 SQL 方法
        return this.baseMapper.selectAllCategories();
    }
}
