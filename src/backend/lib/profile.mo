import Map "mo:core/Map";
import Array "mo:core/Array";
import ProfileTypes "../types/profile";
import CommonTypes "../types/common";

module {
  public type UserProfile = ProfileTypes.UserProfile;

  public func getProfile(profiles : Map.Map<Principal, UserProfile>, owner : Principal) : ?UserProfile {
    profiles.get(owner)
  };

  public func saveProfile(profiles : Map.Map<Principal, UserProfile>, owner : Principal, profile : UserProfile) {
    profiles.add(owner, profile)
  };

  public func addAddress(profiles : Map.Map<Principal, UserProfile>, owner : Principal, address : CommonTypes.Address) {
    switch (profiles.get(owner)) {
      case (?profile) {
        profiles.add(owner, { profile with savedAddresses = profile.savedAddresses.concat([address]) })
      };
      case null {
        profiles.add(owner, { displayName = ""; email = ""; savedAddresses = [address] })
      };
    }
  };

  public func removeAddress(profiles : Map.Map<Principal, UserProfile>, owner : Principal, index : Nat) {
    switch (profiles.get(owner)) {
      case (?profile) {
        var i : Nat = 0;
        let result = profile.savedAddresses.filterMap(
          func(addr) {
            let keep = i != index;
            i += 1;
            if (keep) ?addr else null
          }
        );
        profiles.add(owner, { profile with savedAddresses = result })
      };
      case null {};
    }
  };
};
