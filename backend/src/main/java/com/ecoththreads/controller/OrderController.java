package com.ecoththreads.controller;

import com.ecoththreads.model.OMSOrder;
import com.ecoththreads.repository.InMemoryRepo;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/order")

public class OrderController {

 @PostMapping("/create")
 public OMSOrder create(
     @RequestParam String itemId,
     @RequestParam double price) {

   OMSOrder o =
     new OMSOrder(
       InMemoryRepo.nextId(),
       itemId,
       price
     );

   InMemoryRepo.orders.put(o.getId(), o);
   return o;
 }

 @GetMapping("/all")
 public Map<String, OMSOrder> all() {
   return InMemoryRepo.orders;
 }
}
