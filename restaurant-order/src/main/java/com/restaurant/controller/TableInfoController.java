package com.restaurant.controller;

import com.restaurant.entity.TableInfo;
import com.restaurant.service.TableInfoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 餐桌管理接口
 */
@RestController
@RequestMapping("/table")
public class TableInfoController {

    @Autowired
    private TableInfoService tableInfoService;

    /**
     * 查询所有餐桌
     */
    @GetMapping("/list")
    public List<TableInfo> list() {
        return tableInfoService.list();
    }

    /**
     * 查询所有空闲餐桌
     */
    @GetMapping("/available")
    public List<TableInfo> listAvailable() {
        return tableInfoService.listAvailableTables();
    }

    /**
     * 根据ID查询餐桌
     */
    @GetMapping("/{id}")
    public TableInfo getById(@PathVariable Integer id) {
        return tableInfoService.getById(id);
    }

    /**
     * 根据桌号查询餐桌
     */
    @GetMapping("/number/{tableNumber}")
    public TableInfo getByTableNumber(@PathVariable String tableNumber) {
        return tableInfoService.getByTableNumber(tableNumber);
    }

    /**
     * 添加餐桌
     */
    @PostMapping("/add")
    public boolean add(@RequestBody TableInfo tableInfo) {
        return tableInfoService.save(tableInfo);
    }

    /**
     * 更新餐桌（PUT方式）
     */
    @PutMapping("/update")
    public boolean update(@RequestBody TableInfo tableInfo) {
        return tableInfoService.updateById(tableInfo);
    }

    /**
     * 更新餐桌（POST方式，兼容）
     */
    @PostMapping("/update")
    public boolean updatePost(@RequestBody TableInfo tableInfo) {
        return tableInfoService.updateById(tableInfo);
    }

    /**
     * 更新餐桌状态（PUT方式）
     */
    @PutMapping("/status")
    public boolean updateStatus(@RequestParam Integer tableId,
                                @RequestParam String status) {
        return tableInfoService.updateStatus(tableId, status);
    }

    /**
     * 更新餐桌状态（POST方式，兼容）
     */
    @PostMapping("/status")
    public boolean updateStatusPost(@RequestParam Integer tableId,
                                    @RequestParam String status) {
        return tableInfoService.updateStatus(tableId, status);
    }

    /**
     * 删除餐桌
     */
    @DeleteMapping("/{id}")
    public boolean delete(@PathVariable Integer id) {
        return tableInfoService.removeById(id);
    }
}
