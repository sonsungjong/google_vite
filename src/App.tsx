import { useEffect, useState } from 'react';
import './App.css';

declare const google: any;

export default function App() {
  const [user, setUser] = useState<any>(null);

  function handleCredentialResponse(response: any) {
    console.log("Encoded JWT ID token: " + response.credential);
    // Decode the JWT token to get user information
    const userObject = JSON.parse(atob(response.credential.split('.')[1]));
    console.log(userObject);
    setUser(userObject);
  }

  function handleSignOut() {
    google.accounts.id.revoke(user.email, () => {
      setUser(null);
    });
  }

  useEffect(() => {
    /* global google */
    google.accounts.id.initialize({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID, // Replace with your actual Google Client ID
      callback: handleCredentialResponse,
      auto_select: false, // Disable automatic sign-in
      cancel_on_tap_outside: false, // Prevent One Tap from appearing when clicking outside
      prompt_parent_id: 'no-prompt-here' // Use a non-existent ID to prevent One Tap from rendering
    });

    google.accounts.id.renderButton(
      document.getElementById("signInDiv"),
      { theme: "outline", size: "large" } // customization attributes
    );

    // google.accounts.id.prompt(); // also display the One Tap dialog
  }, []);

  return (
    <div className="App">
      {!user && <div id="signInDiv"></div>}
      {user && (
        <div>
          <img src={user.picture} alt="User profile" />
          <h3>{user.name}</h3>
          <button onClick={handleSignOut}>Sign Out</button>
        </div>
      )}
    </div>
  );
}