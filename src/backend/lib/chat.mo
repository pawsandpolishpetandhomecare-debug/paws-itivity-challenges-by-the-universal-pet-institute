import Map "mo:core/Map";
import Principal "mo:core/Principal";
import List "mo:core/List";
import Types "../types/chat";

module {
  public type Message = Types.Message;
  public type MessageId = Types.MessageId;
  public type PaginatedMessages = Types.PaginatedMessages;

  public func createMessage(
    id : MessageId,
    senderId : Principal,
    senderUsername : Text,
    senderAvatar : ?Text,
    content : Text,
    createdAt : Nat,
  ) : Message {
    {
      id;
      senderId;
      senderUsername;
      senderAvatar;
      content;
      createdAt;
    };
  };

  public func addMessage(
    messages : List.List<Message>,
    message : Message,
  ) : () {
    messages.add(message);
  };

  public func getMessages(
    messages : List.List<Message>,
    offset : Nat,
    limit : Nat,
  ) : PaginatedMessages {
    let total = messages.size();
    let start = if (offset > total) total else offset;
    let end = if (start + limit > total) total else start + limit;
    let slice = List.empty<Message>();
    var i = start;
    while (i < end) {
      slice.add(messages.at(i));
      i += 1;
    };
    {
      messages = slice.toArray();
      totalCount = total;
      hasMore = end < total;
    };
  };

  public func deleteMessage(
    messages : List.List<Message>,
    messageId : MessageId,
  ) : Bool {
    let found = messages.find(func(m) { m.id == messageId });
    switch (found) {
      case (?_) {
        let filtered = messages.filter(func(m) { m.id != messageId });
        messages.clear();
        messages.addAll(filtered.values());
        true;
      };
      case null false;
    };
  };

  public func getMessageById(
    messages : List.List<Message>,
    messageId : MessageId,
  ) : ?Message {
    var result : ?Message = null;
    var index = 0;
    while (index < messages.size() and result == null) {
      let m = messages.at(index);
      if (m.id == messageId) {
        result := ?m;
      };
      index += 1;
    };
    result;
  };

  public func getMessageCount(messages : List.List<Message>) : Nat {
    messages.size();
  };
};
