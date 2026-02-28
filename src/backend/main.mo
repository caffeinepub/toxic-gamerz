import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type Milestone = {
    description : Text;
    target : Nat;
    reached : Bool;
  };

  type Stats = {
    subscriberCount : Nat;
    milestones : [Milestone];
  };

  let contactSubmissions = List.empty<ContactSubmission>();
  let milestonesList = List.empty<Milestone>();

  module Stats {
    public func empty() : Stats {
      {
        subscriberCount = 0;
        milestones = [];
      };
    };
  };

  var stats : Stats = Stats.empty();
  let admin = Principal.fromText("2vxsx-fae");

  public shared ({ caller }) func submitContact(name : Text, email : Text, message : Text) : async () {
    let submission : ContactSubmission = {
      name;
      email;
      message;
      timestamp = Time.now();
    };
    contactSubmissions.add(submission);
  };

  public shared ({ caller }) func updateStats(subscriberCount : Nat) : async () {
    if (caller != admin) { Runtime.trap("Only admin can update stats") };
    let newStats : Stats = {
      subscriberCount;
      milestones = milestonesList.toArray();
    };
    stats := newStats;
  };

  public shared ({ caller }) func addMilestone(description : Text, target : Nat) : async () {
    if (caller != admin) { Runtime.trap("Only admin can add milestones") };
    let milestone : Milestone = {
      description;
      target;
      reached = false;
    };
    milestonesList.add(milestone);
    await updateStats(stats.subscriberCount);
  };

  public shared ({ caller }) func markMilestoneReached(index : Nat) : async () {
    if (caller != admin) { Runtime.trap("Only admin can update milestones") };
    if (index >= milestonesList.size()) {
      Runtime.trap("Milestone index out of bounds");
    };
    let currentMilestone = milestonesList.at(index);
    milestonesList.put(index, {
      description = currentMilestone.description;
      target = currentMilestone.target;
      reached = true;
    });
    await updateStats(stats.subscriberCount);
  };

  public query ({ caller }) func getStats() : async Stats {
    stats;
  };

  public query ({ caller }) func getContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.toArray();
  };
};
