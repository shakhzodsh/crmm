import { MoreOutlined, PlusCircleOutlined } from "@ant-design/icons";
import Caption from "../../../components/Caption";
import { Button, Card, Input } from "antd";
import { useQuery } from "@tanstack/react-query";
import { debounce, instance } from "../../../hooks";
import { useCookies } from "react-cookie";
import type { StackType } from "../../../@types";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Stacks = () => {
  const navigate = useNavigate();
  const [cookies] = useCookies(["token"]);

  // Search
  const [search, setSearch] = useState<string>("");
  const name = debounce(search, 500);

  const { data: stacks = [], isLoading } = useQuery<StackType[]>({
    queryKey: ["stacks", name],
    queryFn: () =>
      instance()
        .get("/stacks", {
          headers: {
            Authorization: `Bearer ${cookies.token}`,
          },
          params: { name },
        })
        .then((res) => res.data.data),
  });

  return (
    <div className="p-5">
      <Caption
        title="Stacks"
        count={stacks.length}
        icon={<PlusCircleOutlined />}
      />

      <Input
        onChange={(e) => setSearch(e.target.value)}
        className="w-75! mt-5"
        allowClear
        size="large"
        placeholder="Search by name"
      />

      <ul className="flex mt-5 flex-wrap gap-5">
        {isLoading
          ? "Loading..."
          : stacks.map((item) => (
              <Card
                key={item.id}
                title={item.name}
                className="border! cursor-pointer border-black!"
                extra={
                  <Button
                    onClick={() => navigate(`${item.id}`)}
                    className="bg-transparent! border! text-black! border-black!"
                    type="primary"
                    icon={<MoreOutlined />}
                  />
                }
                style={{ width: 300 }}
              >
                <p>{item.description}</p>
              </Card>
            ))}
      </ul>
    </div>
  );
};

export default Stacks;
