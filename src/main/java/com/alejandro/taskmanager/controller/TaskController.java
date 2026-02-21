package com.alejandro.taskmanager.controller;

import com.alejandro.taskmanager.model.Task;
import com.alejandro.taskmanager.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")  // Permite conexión desde React
public class TaskController {

    private final TaskService service;

    @GetMapping
    public List<Task> getAll() { return service.getAll(); }

    @PostMapping
    public Task create(@RequestBody Task task) { return service.create(task); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }

    @PatchMapping("/{id}/toggle")
    public Task toggle(@PathVariable Long id) { return service.toggleComplete(id); }
}