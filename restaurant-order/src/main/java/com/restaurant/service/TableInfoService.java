package com.restaurant.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.restaurant.entity.TableInfo;

import java.util.List;

/**
 * 餐桌业务接口
 */
public interface TableInfoService extends IService<TableInfo> {
    
    /**
     * 获取所有空闲餐桌
     */
    List<TableInfo> listAvailableTables();
    
    /**
     * 根据桌号查询餐桌
     */
    TableInfo getByTableNumber(String tableNumber);
    
    /**
     * 更新餐桌状态
     */
    boolean updateStatus(Integer tableId, String status);
}
