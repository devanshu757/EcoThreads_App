package com.ecoththreads.model;

public class OMSOrder {

 private String id;
 private String itemId;
 private double price;
 private String status = "CREATED";

 public OMSOrder() {}

 public OMSOrder(String id,
                 String itemId,
                 double price) {
   this.id = id;
   this.itemId = itemId;
   this.price = price;
 }

 public String getId() { return id; }
 public void setId(String id) { this.id = id; }

 public String getItemId() { return itemId; }
 public void setItemId(String itemId) { this.itemId = itemId; }

 public double getPrice() { return price; }
 public void setPrice(double price) { this.price = price; }

 public String getStatus() { return status; }
 public void setStatus(String status) { this.status = status; }

 public synchronized void markSold() {
   this.status = "SOLD";
 }

 /** Validates that the order data is sane */
 public void validate() {
   if (price <= 0) {
     throw new IllegalArgumentException("Order price must be positive");
   }
 }
}
