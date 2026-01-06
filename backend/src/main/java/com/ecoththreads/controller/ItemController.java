package com.ecoththreads.controller;

import com.ecoththreads.model.GarmentItem;
import com.ecoththreads.repository.InMemoryRepo;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/items")

public class ItemController {

 @PostMapping("/create")
 public GarmentItem create(
     @RequestParam String title,
     @RequestParam String condition) {

   GarmentItem i =
     new GarmentItem(
       InMemoryRepo.nextId(),
       title,
       condition
     );

   InMemoryRepo.items.put(i.getId(), i);
   return i;
 }

 @GetMapping("/all")
 public Map<String, GarmentItem> all() {
   return InMemoryRepo.items;
 }
}
