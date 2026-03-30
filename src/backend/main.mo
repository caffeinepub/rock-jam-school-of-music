import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";

actor {
  type Submission = {
    name : Text;
    phone : Text;
    instrument : Text;
    message : Text;
  };

  module Submission {
    public func compare(submission1 : Submission, submission2 : Submission) : Order.Order {
      Text.compare(submission1.name, submission2.name);
    };
  };

  var nextId = 0;
  let submissions = Map.empty<Nat, Submission>();

  public shared ({ caller }) func submitContact(name : Text, phone : Text, instrument : Text, message : Text) : async Nat {
    let id = nextId;
    let submission : Submission = {
      name;
      phone;
      instrument;
      message;
    };
    submissions.add(id, submission);
    nextId += 1;
    id;
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    submissions.values().toArray().sort();
  };
};
