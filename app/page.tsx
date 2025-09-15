"use client";
import React from "react";
import { Layout, Menu } from "antd";
import {
  HomeOutlined,
  InfoCircleOutlined,
  PhoneOutlined,
} from "@ant-design/icons";

const { Header, Sider, Content, Footer } = Layout;

const HomePage: React.FC = () => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      
      <Sider breakpoint="lg" collapsedWidth="0">
        {/* <div
          style={{
            height: "64px",
            margin: "16px",
            background: "rgba(255, 255, 255, 0.3)",
            borderRadius: "8px",
          }}
        /> */}
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["1"]}
          items={[
            {
              key: "1",
              icon: <HomeOutlined />,
              label: "Home",
            },
            {
              key: "2",
              icon: <InfoCircleOutlined />,
              label: "About",
            },
            {
              key: "3",
              icon: <PhoneOutlined />,
              label: "Contact",
            },
          ]}
        />
      </Sider>

      
      <Layout>
        
        <Header
          style={{
            background: "#001529",
            color: "#fff",
            padding: "0 16px",
            fontSize: "18px",
          }}
        >
          My Website
        </Header>

       
        <Content style={{ margin: "16px", padding: "24px", background: "#fff" }}>
  <h1>Selamat Datang di perusahaan </h1>
  <p>
    Perusahaan saya adalah perusahaan yang bergerak di bidang desain dan pengembangan
    website modern. Kami membantu bisnis <br/>dan individu untuk memiliki tampilan
    digital yang profesional, responsif, dan mudah digunakan.
  </p>
  <p>
    Layanan utama kami meliputi desain UI/UX, pembuatan website kustom, serta
    integrasi dengan teknologi terbaru. <br/>Dengan tim yang berpengalaman, kami
    berkomitmen untuk memberikan solusi digital yang sesuai dengan kebutuhan
    Anda.
  </p>
  <p>
    Hubungi kami melalui menu <b>Contact</b> untuk informasi lebih lanjut atau
    melalui menu <b>About</b> untuk mengenal lebih dekat siapa kami.
  </p>
</Content>

        
        <Footer style={{ textAlign: "center" }}>
          ©2025 Created by Company
        </Footer>
      </Layout>
    </Layout>
  );
};

export default HomePage;
