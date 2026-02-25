import { useMutation } from "@tanstack/react-query";
import { Button, Form, Input } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { instance } from "../../hooks";
import { toast } from "react-hot-toast";
import { useCookies } from "react-cookie";

const Login = () => {
  const [, setCookie] = useCookies(["token"]);

  const LoginFn = useMutation({
    mutationFn: (data: { email: string; password: string }) =>
      instance().post("/auth/login", data),

    onSuccess: (res) => {
      toast.success("Successfully signed!");
      setCookie("token", res.data.data.tokens.accessToken);
    },

    onError: () => {
      toast.error("Login failed!");
    },
  });

  const onFinish = (values: { email: string; password: string }) => {
    LoginFn.mutate(values);
  };

  return (
    <div className="h-screen bg-slate-900/50 flex items-center justify-center">
      <Form
        className="bg-white p-5 rounded-xl"
        autoComplete="off"
        name="login"
        style={{ minWidth: 400 }}
        onFinish={onFinish}
      >
        <Form.Item
          name="email"
          rules={[{ required: true, message: "Please input your Email!" }]}
        >
          <Input
            allowClear
            size="large"
            prefix={<UserOutlined className="text-[18px] text-[#c6c6c6]" />}
            placeholder="example@gmail.com"
          />
        </Form.Item>

        <Form.Item
          name="password"
          rules={[{ required: true, message: "Please input your Password!" }]}
        >
          <Input.Password
            size="large"
            prefix={<LockOutlined className="text-[18px] text-[#c6c6c6]" />}
            placeholder="********"
          />
        </Form.Item>

        <Form.Item>
          <Button
            className="bg-amber-600 font-bold"
            size="middle"
            block
            type="primary"
            htmlType="submit"
            loading={LoginFn.isPending}
          >
            Log in
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Login;
