package com.bua.lms.service;

import com.bua.lms.model.User;
import com.bua.lms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImpl implements UserService{

    @Autowired
    private UserRepository userRepository;

    @Override
    public void createUser(User user) {
        userRepository.save(user);
    }

    @Override
    public List<User> getUsers() {
        return userRepository.findAll();
    }

    @Override
    public User getUserById(int id) {
        return userRepository.findById(id).get();
    }

    @Override
    public Page<User> getUsersByPage(int pageNumber,int pageSize) {

        Pageable pageable = PageRequest.of(pageNumber,pageSize);
        return userRepository.findAll(pageable);
    }

    @Override
    public User updateUser(int id, User updatedUser) {

        User oldUser = userRepository.findById(id).get();

        oldUser.setFirstName(updatedUser.getFirstName());
        oldUser.setLastName(updatedUser.getLastName());
        oldUser.setEmail(updatedUser.getEmail());

        if (updatedUser.getPassword() != null &&
                !updatedUser.getPassword().isBlank()) {
            oldUser.setPassword(updatedUser.getPassword());
        }

        oldUser.setRole(updatedUser.getRole());

        userRepository.save(oldUser);

        return oldUser;
    }

    @Override
    public void deleteUser(int id) {

        User user=userRepository.findById(id).get();
        userRepository.delete(user);

    }

}