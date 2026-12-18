package com.bua.lms.service;


import com.bua.lms.model.User;
import org.springframework.data.domain.Page;

import java.util.List;

public interface UserService {
    public void createUser(User user);
    public List<User> getUsers();
    public User getUserById(int id);
    public Page<User> getUsersByPage(int pageNumber,int pageSize);
    public User updateUser(int id, User updatedUser);
    public void deleteUser(int id);
}