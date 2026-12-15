"use client";

import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Switch,
  InputNumber,
  Tag,
  Space,
  Popconfirm,
  Upload,
  App,
} from "antd";
import type { UploadProps } from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ExportOutlined,
  InboxOutlined,
} from "@ant-design/icons";

interface ProjectRecord {
  id: number;
  title: string;
  slug: string;
  category: string;
  clientType: string;
  summary: string;
  description: string;
  demoUrl: string | null;
  coverImage: string;
  techStack: string[];
  featured: boolean;
  order: number;
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ProjectRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [previewImg, setPreviewImg] = useState<string>("");
  const [form] = Form.useForm();
  const { message } = App.useApp();

  const fetchProjects = async () => {
    setLoading(true);
    const res = await fetch("/api/admin/projects");
    if (res.ok) setProjects(await res.json());
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setPreviewImg("");
    form.resetFields();
    form.setFieldsValue({
      category: "WEB_SYSTEM",
      featured: true,
      order: projects.length + 1,
      techStack: ["Next.js", "TypeScript", "MySQL", "Prisma"],
    });
    setModalOpen(true);
  };

  const openEdit = (record: ProjectRecord) => {
    setEditing(record);
    setPreviewImg(record.coverImage || "");
    form.setFieldsValue(record);
    setModalOpen(true);
  };

  const uploadProps: UploadProps = {
    name: "file",
    multiple: false,
    showUploadList: false,
    accept: "image/png,image/jpeg,image/webp",
    customRequest: async ({ file, onSuccess, onError }) => {
      try {
        const formData = new FormData();
        formData.append("file", file as Blob);

        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Yükleme hatası");

        form.setFieldValue("coverImage", data.url);
        setPreviewImg(data.url);
        message.success("Ekran görüntüsü yüklendi.");
        onSuccess?.(data);
      } catch (err) {
        message.error("Görsel yüklenemedi.");
        onError?.(err as Error);
      }
    },
  };

  const handleSave = async (values: Record<string, unknown>) => {
    setSaving(true);
    try {
      const url = editing
        ? `/api/admin/projects/${editing.id}`
        : "/api/admin/projects";
      const method = editing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error();
      message.success(
        editing ? "Proje güncellendi." : "Yeni proje vitrine eklendi.",
      );
      setModalOpen(false);
      fetchProjects();
    } catch {
      message.error("İşlem sırasında hata oluştu.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      message.success("Proje silindi.");
      fetchProjects();
    }
  };

  const columns = [
    {
      title: "Sıra",
      dataIndex: "order",
      width: 70,
    },
    {
      title: "Önizleme",
      dataIndex: "coverImage",
      width: 110,
      render: (img: string) =>
        img && !img.includes("default") ? (
          <img
            src={img}
            alt="Demo"
            className="w-20 h-12 object-cover rounded-md border border-slate-200"
          />
        ) : (
          <div className="w-20 h-12 rounded-md bg-slate-900 text-[10px] text-slate-400 flex items-center justify-center">
            Görsel Yok
          </div>
        ),
    },
    {
      title: "Proje / Demo Başlığı",
      dataIndex: "title",
      render: (text: string, record: ProjectRecord) => (
        <div>
          <p className="font-semibold text-slate-900 m-0">{text}</p>
          <span className="text-xs text-slate-500">{record.clientType}</span>
        </div>
      ),
    },
    {
      title: "Kategori",
      dataIndex: "category",
      render: (cat: string) => <Tag color="blue">{cat}</Tag>,
    },
    {
      title: "Canlı Link",
      dataIndex: "demoUrl",
      render: (url: string | null) =>
        url && url !== "#" ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 text-xs inline-flex items-center gap-1"
          >
            Aç <ExportOutlined />
          </a>
        ) : (
          <span className="text-slate-400 text-xs">Özel Demo</span>
        ),
    },
    {
      title: "İşlemler",
      key: "actions",
      width: 120,
      render: (_: unknown, record: ProjectRecord) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            size="small"
            onClick={() => openEdit(record)}
          />
          <Popconfirm
            title="Bu projeyi silmek istediğinize emin misiniz?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button icon={<DeleteOutlined />} size="small" danger />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Demo & Referans Vitrini
          </h1>
          <p className="text-slate-500 text-sm">
            Ekran görüntüleri ve canlı demo bağlantılarını yönetin
          </p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={openCreate}
        >
          Yeni Demo Ekle
        </Button>
      </div>

      <Table
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={projects}
        className="bg-white rounded-xl border border-slate-200 overflow-hidden"
      />

      <Modal
        title={editing ? "Projeyi Düzenle" : "Yeni Demo / Proje Ekle"}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
        width={680}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          className="mt-4"
        >
          <Form.Item
            name="title"
            label="Proje Başlığı"
            rules={[{ required: true }]}
          >
            <Input placeholder="Örn: Kaya & Partners — Hukuk Bürosu Platformu" />
          </Form.Item>

          <Form.Item label="Vitrin Ekran Görüntüsü">
            <Upload.Dragger {...uploadProps} className="!bg-slate-50">
              {previewImg && !previewImg.includes("default") ? (
                <div className="py-2">
                  <img
                    src={previewImg}
                    alt="Önizleme"
                    className="max-h-40 mx-auto rounded-lg shadow-sm border border-slate-200"
                  />
                  <p className="text-xs text-blue-600 mt-2">
                    Değiştirmek için tıklayın veya yeni görsel sürükleyin
                  </p>
                </div>
              ) : (
                <div className="py-3">
                  <p className="ant-upload-drag-icon">
                    <InboxOutlined className="!text-blue-600" />
                  </p>
                  <p className="text-sm font-medium text-slate-700">
                    Ekran görüntüsünü buraya sürükleyin veya seçin
                  </p>
                  <p className="text-xs text-slate-400">
                    Önerilen boyut: 1280×720px (JPG, PNG, WEBP)
                  </p>
                </div>
              )}
            </Upload.Dragger>
          </Form.Item>

          <Form.Item name="coverImage" label="Görsel Yolu / URL">
            <Input
              placeholder="/uploads/demos/..."
              onChange={(e) => setPreviewImg(e.target.value)}
            />
          </Form.Item>

          <div className="grid sm:grid-cols-2 gap-4">
            <Form.Item
              name="category"
              label="Kategori"
              rules={[{ required: true }]}
            >
              <Select
                options={[
                  { label: "Kurumsal Web (WEB_SYSTEM)", value: "WEB_SYSTEM" },
                  { label: "SaaS Platformu (SAAS)", value: "SAAS" },
                  {
                    label: "Otomasyon & Bot (AUTOMATION)",
                    value: "AUTOMATION",
                  },
                ]}
              />
            </Form.Item>

            <Form.Item
              name="clientType"
              label="Sektör / Müşteri Tipi"
              rules={[{ required: true }]}
            >
              <Input placeholder="Örn: Hukuk & Danışmanlık" />
            </Form.Item>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <Form.Item
              name="demoUrl"
              label="Canlı Demo URL"
              className="sm:col-span-2"
            >
              <Input placeholder="https://lawyer-demo-orion.netlify.app" />
            </Form.Item>

            <Form.Item name="order" label="Vitrin Sırası">
              <InputNumber min={0} className="w-full" />
            </Form.Item>
          </div>

          <Form.Item name="techStack" label="Kullanılan Teknolojiler">
            <Select
              mode="tags"
              placeholder="Teknoloji yazıp Enter'a basın"
              options={[
                { value: "Next.js" },
                { value: "TypeScript" },
                { value: "Ant Design" },
                { value: "Tailwind CSS" },
                { value: "MySQL" },
                { value: "Prisma" },
                { value: "Framer Motion" },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="summary"
            label="Kısa Vitrin Özeti"
            rules={[{ required: true }]}
          >
            <Input.TextArea rows={2} />
          </Form.Item>

          <Form.Item name="description" label="Detaylı Teknik Açıklama">
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item name="featured" label="Öne Çıkan" valuePropName="checked">
            <Switch />
          </Form.Item>

          <div className="flex justify-end gap-3 pt-2">
            <Button onClick={() => setModalOpen(false)}>İptal</Button>
            <Button type="primary" htmlType="submit" loading={saving}>
              Kaydet
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
}
