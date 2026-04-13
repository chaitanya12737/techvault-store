import CommonTypes "common";

module {
  public type UserProfile = {
    displayName : Text;
    email : Text;
    savedAddresses : [CommonTypes.Address];
  };
};
