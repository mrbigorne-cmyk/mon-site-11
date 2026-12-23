import MixinStorage "blob-storage/Mixin";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  include MixinStorage();

  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types
  public type UserProfile = {
    name : Text;
  };

  public type ImageMetaData = {
    id : Text;
    name : Text;
    url : Text;
  };

  public type NoRealisationsContent = {
    images : [ImageMetaData];
    description : Text;
  };

  // State variables
  var _isNoRealisationsVisible = true;
  var _visitCount = 0;
  var _description = "";

  let images = Map.empty<Text, ImageMetaData>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User profile management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Visibility management - Public access (admin dashboard accessible without authentication)
  public query ({ caller }) func isNoRealisationsPageVisible() : async Bool {
    _isNoRealisationsVisible;
  };

  // Admin dashboard functions - No authentication required per specification
  public shared ({ caller }) func toggleNoRealisationsPageVisibility() : async Bool {
    _isNoRealisationsVisible := not _isNoRealisationsVisible;
    _isNoRealisationsVisible;
  };

  public shared ({ caller }) func setNoRealisationsPageVisibility(visible : Bool) : async Bool {
    _isNoRealisationsVisible := visible;
    _isNoRealisationsVisible;
  };

  // Visit counter - Public increment, public read for admin dashboard
  public shared ({ caller }) func incrementVisits() : async () {
    _visitCount += 1;
  };

  public query ({ caller }) func getVisits() : async Nat {
    _visitCount;
  };

  // Content management - Public access for admin dashboard (no authentication required)
  public query ({ caller }) func getDescription() : async Text {
    _description;
  };

  public shared ({ caller }) func setDescription(description : Text) : async () {
    _description := description;
  };

  public shared ({ caller }) func saveImageMetaData(image : ImageMetaData) : async () {
    images.add(image.id, image);
  };

  public shared ({ caller }) func deleteImageMetaData(id : Text) : async () {
    images.remove(id);
  };

  public query ({ caller }) func getAllImagesMetaData() : async [ImageMetaData] {
    let iter = images.values();
    iter.toArray();
  };

  // Public read access for displaying content on public page
  public query ({ caller }) func getNoRealisationsContent() : async NoRealisationsContent {
    if (not _isNoRealisationsVisible) {
      return ({
        images = [];
        description = "";
      });
    };

    {
      description = _description;
      images = images.values().toArray();
    };
  };
};
