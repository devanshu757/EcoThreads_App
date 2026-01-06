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

 public String getItemId() { return itemId; }

 public double getPrice() { return price; }

 public String getStatus() { return status; }

 public synchronized void markSold() {
   this.status = "SOLD";
 }
}
