import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Order "mo:core/Order";

actor {
  type ContactFormSubmission = {
    id : Nat;
    name : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactFormSubmission {
    public func compare(submission1 : ContactFormSubmission, submission2 : ContactFormSubmission) : Order.Order {
      Nat.compare(submission1.id, submission2.id);
    };
  };

  let submissions = List.empty<ContactFormSubmission>();
  var nextId = 0;

  public shared ({ caller }) func submitContactForm(name : Text, phone : Text, message : Text) : async () {
    let newSubmission : ContactFormSubmission = {
      id = nextId;
      name;
      phone;
      message;
      timestamp = Time.now();
    };

    submissions.add(newSubmission);
    nextId += 1;
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactFormSubmission] {
    submissions.toArray().sort();
  };
};
