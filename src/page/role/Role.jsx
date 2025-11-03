import { Button,Input, Space } from "antd";
import { Flex } from 'antd';
import React from "react";
function Role(){
    return<div >
           
        <div className="role-header">
             <Space>
                <h1>Role</h1>
                <Input placeholder="Search" />
                </Space>
        </div>
        
        <div>
            <Flex>
                <Button type="primary">Click</Button>
            </Flex>
        </div>
    </div>
}
export default Role;