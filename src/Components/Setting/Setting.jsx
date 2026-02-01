import style from "./Setting.module.css"
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Checkbox,
  Input,
  Link,
} from "@heroui/react";
import { Tabs, Tab, Card, CardBody } from "@heroui/react";
import axios from "axios";
import { useContext, useState } from "react";
import { UserContext } from './../../context/UserContext';
import { useNavigate } from 'react-router-dom';
import toast from "react-hot-toast";


export default function Setting({ refetchUser }) {


  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);


  let { UserLogin, SetUserLogin } = useContext(UserContext)
  let navigate = useNavigate()
  function signout() {
    localStorage.removeItem("userToken")
    SetUserLogin(null)
    navigate("/login")
  }

  async function uploadPhoto() {
    if (!photo) return;

    const formData = new FormData();
    formData.append("photo", photo);

    try {
      setLoading(true);

      await axios.put(
        "https://linked-posts.routemisr.com/users/upload-photo",
        formData,
        {
          headers: {
            token: localStorage.getItem("userToken"),
          },
        }
      );


      toast.success("Photo uploaded successfully ");
      if (refetchUser) refetchUser()
    } catch (error) {
      console.error(error);
      toast.error("Upload failed ");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <h3 className="font-semibold text-xl">Settings</h3>

      <hr className="border-slate-600 opacity-10 mt-3" />
      <div className="container my-7">
        <div className="row">
          <div className="">
            <Tabs aria-label="Options" isVertical={true}>
              <Tab key="general" title="General">
                <Card >
                  <CardBody >
                    <Input label="Choose new Photo" type="file" onChange={(e) => setPhoto(e.target.files[0])} />
                    <Button color="primary" isLoading={loading}
                      onPress={uploadPhoto} className="mt-4">Add</Button>
                  </CardBody>
                </Card>
              </Tab>
              <Tab key="account" title="Account">
                <Card>
                  <CardBody>
                    Delete Account
                  </CardBody>
                </Card>
              </Tab>
              <Tab key="logout" title="Logout">
                <Card>
                  <CardBody>
                    <Button color="primary" isLoading={loading}
                      onPress={signout} className="mt-4">logout</Button>
                  </CardBody>
                </Card>
              </Tab>
            </Tabs>
          </div>
        </div>
      </div>


    </>
  )
}
