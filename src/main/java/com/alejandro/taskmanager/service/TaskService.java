package com.alejandro.taskmanager.service;

import com.alejandro.taskmanager.model.Task;
import com.alejandro.taskmanager.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository repository;

    public List<Task> getAll() { return repository.findAll(); }
    public Task create(Task task){ return repository.save(task); }
    public void delete(Long id) { repository.deleteById(id); }

    public Task toggleComplete(Long id) {
        Task task = repository.findById(id).orElseThrow();
        task.setCompleted(!task.isCompleted());
        return repository.save(task);
    }
}
