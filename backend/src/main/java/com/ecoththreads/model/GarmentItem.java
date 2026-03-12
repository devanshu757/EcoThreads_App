package com.ecoththreads.model;

import java.util.concurrent.atomic.AtomicInteger;

public class GarmentItem {

 private String id;
 private String title;
 private String condition;
 private String description;
 private String category;
 private double price;
 private String imageUrl;
 private AtomicInteger ecoScore = new AtomicInteger(50);
 private boolean availableForSwap = true;
 private boolean donated = false;

 public GarmentItem() {}

 public GarmentItem(String id,
                    String title,
                    String condition) {
   this.id = id;
   this.title = title;
   this.condition = condition;
 }

 public String getId() { return id; }
 public void setId(String id) { this.id = id; }

 public String getTitle() { return title; }
 public void setTitle(String title) { this.title = title; }

 public String getCondition() { return condition; }
 public void setCondition(String condition) { this.condition = condition; }

 public String getDescription() { return description; }
 public void setDescription(String description) { this.description = description; }

 public String getCategory() { return category; }
 public void setCategory(String category) { this.category = category; }

 public double getPrice() { return price; }
 public void setPrice(double price) { this.price = price; }

 public String getImageUrl() { return imageUrl; }
 public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

 public int getEcoScore() {
   return ecoScore.get();
 }

 public synchronized void improveScore(int v) {
   ecoScore.addAndGet(v);
 }

 public boolean isAvailableForSwap() {
   return availableForSwap;
 }

 /** Alias used by SwapService */
 public boolean isSwapable() {
   return availableForSwap;
 }

 /** Legacy alias */
 public boolean isSwapAllowed() {
   return availableForSwap;
 }

 public synchronized void setSwap(boolean s) {
   this.availableForSwap = s;
 }

 public boolean isDonated() { return donated; }

 /** Called by DonationService when an item is scheduled for pickup */
 public synchronized void markDonated() {
   this.donated = true;
   this.availableForSwap = false;
 }
}
