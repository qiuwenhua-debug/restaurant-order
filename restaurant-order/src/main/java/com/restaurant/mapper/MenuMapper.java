package com.restaurant.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.restaurant.entity.Menu;
import org.apache.ibatis.annotations.Select;

import java.util.List;

/**
 * 菜品数据访问层
 */
public interface MenuMapper extends BaseMapper<Menu> {

    /**
     * 查询所有不重复的分类
     * 使用 @Select 注解直接编写 SQL
     */
    @Select("SELECT DISTINCT category FROM menu ORDER BY category")
    List<String> selectAllCategories();
}
