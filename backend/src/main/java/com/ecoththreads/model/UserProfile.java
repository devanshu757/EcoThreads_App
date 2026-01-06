package com.ecoththreads.model;

public class UserProfile {

 private String id;
 private String name;
 private String location;
 private int rigidStyleScore = 70;

 public UserProfile() {}

 public UserProfile(String id,
                    String name,
                    String location) {
   this.id = id;
   this.name = name;
   this.location = location;
 }

 public String getId() { return id; }

 public String getName() { return name; }

 public String getLocation() { return location; }

 public int getRigidStyleScore() {
   return rigidStyleScore;
 }
}
