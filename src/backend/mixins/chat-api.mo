import Map "mo:core/Map";
import Principal "mo:core/Principal";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/chat";
import AuthTypes "../types/auth";
import ChatLib "../lib/chat";

mixin (
  messages : List.List<Types.Message>,
  nextMessageId : { var value : Nat },
  users : Map.Map<Principal, AuthTypes.User>,
) {
  public shared ({ caller }) func sendMessage(content : Text) : async Types.Message {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot send messages");
    let user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    let id = nextMessageId.value;
    nextMessageId.value += 1;
    let now = Time.now() |> Int.toNat(_);
    let message = ChatLib.createMessage(id, caller, user.profile.username, user.profile.avatar, content, now);
    ChatLib.addMessage(messages, message);
    message;
  };

  public query func getMessages(offset : Nat, limit : Nat) : async Types.PaginatedMessages {
    ChatLib.getMessages(messages, offset, limit);
  };

  public shared ({ caller }) func deleteMessage(messageId : Types.MessageId) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot delete messages");
    switch (ChatLib.getMessageById(messages, messageId)) {
      case (?m) {
        if (m.senderId != caller) Runtime.trap("Not authorized to delete this message");
        ChatLib.deleteMessage(messages, messageId);
      };
      case null false;
    };
  };

  public query func getMessageCount() : async Nat {
    ChatLib.getMessageCount(messages);
  };
};
