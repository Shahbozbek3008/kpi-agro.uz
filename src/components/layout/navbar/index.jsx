import {Container} from "@/styles/style";
import {NavbarWrapper} from "./navbar";
import {Link, useNavigate} from "react-router-dom";
import IconNavLogo from "@/assets/icons/navbar/nav-logo.svg?react";
import NavItem from "./items";
import {Avatar, Button, Drawer, Input, Menu} from "@mantine/core";
import IconSearch from "@/assets/icons/navbar/seach.svg?react";
import IconBal from "@/assets/icons/navbar/bal.svg?react";
import IconAvatar from "@/assets/icons/navbar/Avatar.svg?react";
import {IoIosExit} from "react-icons/io";
import {queryClient} from "@/config/react-query.js";
import {RxHamburgerMenu} from "react-icons/rx";
import {useDisclosure} from "@mantine/hooks";

export default function NavbarComponent() {
    const [opened, { open, close }] = useDisclosure(false);
    const navigate = useNavigate()
    return (
        <>
            <NavbarWrapper>
                <Container>
                    <div className="inner">
                        <Link to={"/dashboard/ministry"} className="logo">
                            <IconNavLogo/>
                        </Link>
                        <div className="itemWrap">
                            <NavItem/>
                        </div>
                        <div className="searchWrap">
                            <Input
                                size="xs"
                                placeholder="Bo‘lim, boshqarma yoki hududiy tashkilot…"
                                radius={"md"}
                                rightSection={<IconSearch/>}
                            />
                        </div>

                        <div className="profel">
                            <Button p={8} className="bal">
                                <IconBal/>
                            </Button>
                            <Menu openDelay={100} closeDelay={400}>
                                <Menu.Target>
                                    <Avatar size={32} src={<IconAvatar/>} alt="it's me"/>
                                </Menu.Target>
                                <Menu.Dropdown>
                                    <Menu.Item
                                        onClick={() => {
                                            localStorage.clear();
                                            queryClient.removeQueries();
                                            navigate("/");
                                        }}
                                    >
                                        <div style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
                                            <IoIosExit style={{color: '#E6483D', fontSize: '18px'}}/>
                                            Chiqish
                                        </div>
                                    </Menu.Item>
                                </Menu.Dropdown>
                            </Menu>
                            <Button onClick={open} variant="subtle" color="gray" px={6} className="hamburger-btn">
                                <RxHamburgerMenu style={{fontSize: '26px'}}/>
                            </Button>
                        </div>
                    </div>
                </Container>
                <Drawer opened={opened} onClose={close} size={"60%"} title={<IconNavLogo/>}>
                    <NavItem/>
                </Drawer>
            </NavbarWrapper>
        </>

    );
}
