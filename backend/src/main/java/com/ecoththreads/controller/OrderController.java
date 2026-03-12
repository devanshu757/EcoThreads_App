package com.ecoththreads.controller;

import com.ecoththreads.model.OMSOrder;
import com.ecoththreads.repository.InMemoryRepo;
import com.ecoththreads.service.OrderService;

import org.springframework.web.bind.annotation.*;
import java.util.Collection;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/order")
public class OrderController {

 private final OrderService orderService;

 public OrderController(OrderService orderService) {
   this.orderService = orderService;
 }

 @PostMapping("/create")
 public OMSOrder create(
     @RequestParam String itemId,
     @RequestParam double price) {

   OMSOrder o = new OMSOrder(
     InMemoryRepo.nextId(),
     itemId,
     price
   );

   return orderService.create(o);
 }

 @GetMapping("/all")
 public Collection<OMSOrder> all() {
   return InMemoryRepo.orders.values();
 }
}
