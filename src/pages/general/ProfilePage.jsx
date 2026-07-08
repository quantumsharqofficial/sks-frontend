import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Axios from "../../utils/Axios";
import { Icon } from "@iconify/react";

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));

  useEffect(() => {
    const loadProfile = async () => {
      if (!user?.email) return;
      try {
        const response = await Axios.get("/employee/by-email", {
          params: { email: user.email },
        });
        const payload = response.data?.data || response.data?.response;
        setProfile(payload);
      } catch (err) {
        console.error("Profile loading failed", err);
      }
    };
    loadProfile();
  }, [user]);

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-sky-600 to-indigo-600 p-8 flex items-center gap-6">
          <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-lg">
            {profile?.photo ? (
              <img
                src={profile.photo}
                alt="avatar"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="bg-white w-full h-full flex items-center justify-center text-6xl">
                <Icon icon="mdi:account-circle-outline" />
              </div>
            )}
          </div>
          <div className="text-white">
            <h1 className="text-3xl font-semibold">{profile.name}</h1>
            <p className="text-sm uppercase tracking-[0.4em]">{profile.work_role || profile.role}</p>
            <p className="text-sm mt-1">{profile.team || profile.specialisation}</p>
          </div>
        </div>
        <div className="p-8 grid gap-6 text-gray-700">
          <Detail label="Employee ID" value={profile.employee_ID} />
          <Detail label="Email" value={profile.email} />
          <Detail label="Contact" value={profile.mobileNumber || profile.contactNo} />
          <Detail label="Gender" value={profile.gender} />
          <Detail label="Hire Date" value={profile.hireDate ? new Date(profile.hireDate).toLocaleDateString() : "—"} />
          <Detail label="Team" value={profile.team || "—"} />
          <Detail label="Manager" value={profile.manager || "—"} />
          <Detail label="Previous Experience" value={`${profile.previousExperience || 0} years`} />
        </div>
      </div>
    </div>
  );
};

const Detail = ({ label, value }) => (
  <div className="flex justify-between border-b border-gray-100 pb-2 last:border-b-0 last:pb-0">
    <p className="text-xs uppercase tracking-[0.3em] text-gray-400">{label}</p>
    <p className="text-sm font-medium">{value ?? "—"}</p>
  </div>
);

export default ProfilePage;
