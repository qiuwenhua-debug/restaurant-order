package com.restaurant.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.restaurant.entity.TableInfo;
import com.restaurant.mapper.TableInfoMapper;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 餐桌业务实现类
 */
@Service
public class TableInfoServiceImpl extends ServiceImpl<TableInfoMapper, TableInfo> implements TableInfoService {

    @Override
    public List<TableInfo> listAvailableTables() {
        LambdaQueryWrapper<TableInfo> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(TableInfo::getStatus, "空闲");
        return this.list(wrapper);
    }

    @Override
    public TableInfo getByTableNumber(String tableNumber) {
        LambdaQueryWrapper<TableInfo> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(TableInfo::getTableNumber, tableNumber);
        return this.getOne(wrapper);
    }

    @Override
    public boolean updateStatus(Integer tableId, String status) {
        TableInfo tableInfo = new TableInfo();
        tableInfo.setTableId(tableId);
        tableInfo.setStatus(status);
        return this.updateById(tableInfo);
    }
}
