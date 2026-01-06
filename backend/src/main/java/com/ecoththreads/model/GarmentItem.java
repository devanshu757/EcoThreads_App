package com.ecoththreads.model;

import java.util.concurrent.atomic.AtomicInteger;

public class GarmentItem {

 private String id;
 private String title;
 private String condition;
 private AtomicInteger ecoScore = new AtomicInteger(50);
 private boolean availableForSwap = true;

 public GarmentItem() {}

 public GarmentItem(String id,
                    String title,
                    String condition) {
   this.id = id;
   this.title = title;
   this.condition = condition;
 }

 public String getId() { return id; }

 public String getTitle() { return title; }

 public String getCondition() { return condition; }

 public int getEcoScore() {
   return ecoScore.get();
 }

 public synchronized void improveScore(int v) {
   ecoScore.addAndGet(v);
 }

 public boolean isSwapAllowed() {
   return availableForSwap;
 }

 public synchronized void setSwap(boolean s) {
   this.availableForSwap = s;
 }
}
