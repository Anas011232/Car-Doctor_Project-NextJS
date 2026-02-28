"use client";
import React from "react";
import { Form, Input, Button, message } from "antd";
import { MailOutlined, PhoneOutlined, EnvironmentOutlined } from "@ant-design/icons";

export default function ContactPage() {
  const onFinish = (values) => {
    console.log("Message submitted:", values);
    message.success("Your message has been sent!");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold text-primary text-center mb-12">
        Contact Us
      </h1>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Contact Info Section */}
        <div className="space-y-8">
          <h2 className="text-3xl font-semibold text-secondary">Get in Touch</h2>
          <p className="text-gray-600 leading-relaxed">
            Have questions, suggestions, or just want to say hello? Our team is ready to answer all your inquiries promptly.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-gray-700">
              <EnvironmentOutlined className="text-primary text-xl" />
              <span>123 Car Street, Motor City, USA</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <PhoneOutlined className="text-primary text-xl" />
              <span>+1 (234) 567-8901</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <MailOutlined className="text-primary text-xl" />
              <span>support@cardoctor.com</span>
            </div>
          </div>

          <div className="flex space-x-4 mt-4">
            <a href="#" className="btn btn-circle btn-outline btn-primary">F</a>
            <a href="#" className="btn btn-circle btn-outline btn-primary">T</a>
            <a href="#" className="btn btn-circle btn-outline btn-primary">I</a>
          </div>
        </div>

        {/* Contact Form Section */}
        <div>
          <Form
            layout="vertical"
            onFinish={onFinish}
            className="space-y-6 bg-base-100 p-8 rounded-2xl shadow-lg"
          >
            <Form.Item
              label="Name"
              name="name"
              rules={[{ required: true, message: "Please enter your name" }]}
            >
              <Input placeholder="Your Name" />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please enter your email" },
                { type: "email", message: "Please enter a valid email" },
              ]}
            >
              <Input placeholder="you@example.com" />
            </Form.Item>

            <Form.Item
              label="Message"
              name="message"
              rules={[{ required: true, message: "Please write your message" }]}
            >
              <Input.TextArea rows={6} placeholder="Your message..." />
            </Form.Item>

            <div className="text-center">
              <Button type="primary" htmlType="submit" size="large">
                Send Message
              </Button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
}