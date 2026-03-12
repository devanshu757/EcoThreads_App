package com.ecoththreads.controller;

import com.ecoththreads.model.GarmentItem;
import com.ecoththreads.repository.InMemoryRepo;
import com.ecoththreads.service.ItemService;
import com.ecoththreads.service.ai.PriceAdvisor;

import org.springframework.web.bind.annotation.*;
import java.util.Collection;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/items")
public class ItemController {

 private final ItemService itemService;
 private final PriceAdvisor priceAdvisor;

 public ItemController(ItemService itemService, PriceAdvisor priceAdvisor) {
   this.itemService = itemService;
   this.priceAdvisor = priceAdvisor;
 }

 @PostMapping("/create")
 public GarmentItem create(
     @RequestParam String title,
     @RequestParam String condition,
     @RequestParam(required = false, defaultValue = "") String description,
     @RequestParam(required = false, defaultValue = "") String category,
     @RequestParam(required = false, defaultValue = "") String imageUrl) {

   GarmentItem i = new GarmentItem(
     InMemoryRepo.nextId(),
     title,
     condition
   );
   i.setDescription(description);
   i.setCategory(category);
   i.setImageUrl(imageUrl);
   i.setPrice(priceAdvisor.suggestPrice(condition));

   InMemoryRepo.items.put(i.getId(), i);
   return i;
 }

 @GetMapping("/all")
 public Collection<GarmentItem> all() {
   return InMemoryRepo.items.values();
 }

 @GetMapping("/{id}")
 public GarmentItem getById(@PathVariable String id) {
   GarmentItem item = InMemoryRepo.items.get(id);
   if (item == null) throw new IllegalStateException("Item not found: " + id);
   return item;
 }
}
