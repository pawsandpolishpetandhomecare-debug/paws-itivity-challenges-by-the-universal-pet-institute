import Principal "mo:core/Principal";

module {
  public type MessageId = Nat;

  public type Message = {
    id : MessageId;
    senderId : Principal;
    senderUsername : Text;
    senderAvatar : ?Text;
    content : Text;
    createdAt : Nat;
  };

  public type PaginatedMessages = {
    messages : [Message];
    totalCount : Nat;
    hasMore : Bool;
  };
};
