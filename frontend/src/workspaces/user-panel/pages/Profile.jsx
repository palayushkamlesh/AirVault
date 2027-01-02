
import { useState } from "react";
import Input from "../../shared-ui/components/Input";
import Button from "../../shared-ui/components/Button";

const Profile = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Profile details:", formData);
    alert("Profile updated successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-4xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            My Profile
          </h1>
          <p className="mt-2 text-gray-500">
            Manage your AirVault account information.
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm sm:p-8">

          <form onSubmit={handleSubmit} className="space-y-5">

            <Input
              label="Full Name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />

            <Input
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />

            <Input
              label="Phone Number"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
            />

            <Input
              label="Company Name"
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Enter your company name"
            />

            <Input
              label="Business Address"
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your business address"
            />

            <div className="pt-3">
              <Button type="submit">
                Save Changes
              </Button>
            </div>

          </form>

        </div>
      </div>
    </div>
  );
};

export default Profile;
