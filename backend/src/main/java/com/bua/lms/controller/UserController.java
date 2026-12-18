package com.bua.lms.controller;

import com.bua.lms.model.User;
import com.bua.lms.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/create")
    public ResponseEntity<Void> createUser(@RequestBody User user){
        userService.createUser(user);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @GetMapping("/get-users")
    public List<User> getUsers(){
        return userService.getUsers();
    }

    @GetMapping("/get-user-by-id/{id}")
    public User getUserById(@PathVariable int id){
        User user=userService.getUserById(id);
        return user;
    }

    @GetMapping("/get-user")
    public User getUser(@RequestParam int id){
        User user=userService.getUserById(id);
        return user;
    }

    @GetMapping("/get-users-pagination")
    public Page<User> getUsersByPage(@RequestParam(defaultValue = "0") int pageNumber,
                                     @RequestParam(defaultValue = "5") int pageSize
    ){
        return userService.getUsersByPage(pageNumber,pageSize);
    }

    @PatchMapping("/update-user-by-id/{id}")
    public User updateUser(@PathVariable int id, @RequestBody User updatedUser){
        return userService.updateUser(id,updatedUser);
    }

    @DeleteMapping("/delete-user-by-id/{id}")
    public ResponseEntity<Void> deleteUserById(@PathVariable int id){
        userService.deleteUser(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

}