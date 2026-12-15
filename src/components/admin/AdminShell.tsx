"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Layout, Menu, Button, Avatar, Dropdown } from "antd";
import {
  DashboardOutlined,
  AppstoreOutlined,
  InboxOutlined,
  SettingOutlined,
  LogoutOutlined,
  GlobalOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";

const { Header, Sider, Content } = Layout;

export function AdminShell({
  children,
  adminName = "Kaan Latinler",
}: {
  children: React.ReactNode;
  adminName?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const menuItems = [
    {
      key: "/admin",
      icon: <DashboardOutlined />,
      label: <Link href="/admin">Genel Bakış</Link>,
    },
    {
      key: "/admin/projeler",
      icon: <AppstoreOutlined />,
      label: <Link href="/admin/projeler">Demo & Projeler</Link>,
    },
    {
      key: "/admin/talepler",
      icon: <InboxOutlined />,
      label: <Link href="/admin/talepler">Teklif Talepleri (CRM)</Link>,
    },
    {
      key: "/admin/ayarlar",
      icon: <SettingOutlined />,
      label: <Link href="/admin/ayarlar">Şirket Ayarları</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        trigger={null}
        width={250}
        style={{ background: "#020617" }}
        className="border-r border-slate-800"
      >
        <div className="h-16 flex items-center px-6 border-b border-slate-800/80 gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center shrink-0">
            O.
          </div>
          {!collapsed && (
            <span className="text-white font-bold tracking-tight text-base truncate">
              Orion Admin
            </span>
          )}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[pathname]}
          items={menuItems}
          className="!bg-slate-950 mt-4 px-2"
        />
      </Sider>

      <Layout style={{ minHeight: "100vh", background: "#f8fafc" }}>
        <Header
          style={{ background: "#ffffff", padding: "0 24px", height: 64 }}
          className="border-b border-slate-200 flex items-center justify-between"
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
          />

          <div className="flex items-center gap-4">
            <Link href="/" target="_blank">
              <Button icon={<GlobalOutlined />} size="middle">
                Siteyi Görüntüle
              </Button>
            </Link>

            <Dropdown
              menu={{
                items: [
                  {
                    key: "logout",
                    icon: <LogoutOutlined />,
                    label: "Güvenli Çıkış",
                    danger: true,
                    onClick: handleLogout,
                  },
                ],
              }}
            >
              <div className="flex items-center gap-2.5 cursor-pointer px-2 py-1 rounded-lg hover:bg-slate-100">
                <Avatar className="!bg-blue-700 font-semibold">
                  {adminName.charAt(0).toUpperCase()}
                </Avatar>
                <span className="text-sm font-medium text-slate-700 hidden sm:inline">
                  {adminName}
                </span>
              </div>
            </Dropdown>
          </div>
        </Header>

        <Content
          style={{ padding: "28px 32px", background: "#f8fafc", flex: 1 }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
