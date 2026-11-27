import ContentOutline from "@/components/ContentOutline";
import ContentRow from "@/components/ContentRow";
import ContentRowTitle from "@/components/ContentRowTitle";
import {requireUser} from "@/lib/data/users";

// 用户尚未上传头像时使用的占位图
const DEFAULT_AVATAR = "/uploads/avatars/photography-mahi-mvex7qgK1zA-unsplash.jpg";

export default async function UserInfoPage() {
    // 取数与登录校验统一由数据层完成，未登录或账号不存在会直接重定向到登录页
    const user = await requireUser();

    return (
        <>
            <ContentRowTitle title={"个人基本信息"}/>
            <ContentOutline>

                <ContentRow label="个人头像">
                    <img
                        src={user.avatar || DEFAULT_AVATAR}
                        alt="avatar"
                        className="w-[60px] h-[60px] object-cover rounded-full border-[#CACACA] border-[0.3px]"
                    />
                </ContentRow>
                <ContentRow label="用户名">
                    <span className="text-sm self-center">{user.username}</span>
                </ContentRow>
                <ContentRow label="电子邮箱">
                    <span className="text-sm self-center">{user.email}</span>
                </ContentRow>

            </ContentOutline>
            <ContentRowTitle title={"账号安全"}/>
            <ContentOutline>
                <ContentRow label="密码" buttonText="修改密码">
                    <span className="text-sm self-center">********</span>
                </ContentRow>
            </ContentOutline>
            <ContentRowTitle title={"联系方式"}/>
            <ContentOutline>
                <ContentRow label="联系电话">
                    <span className="text-sm self-center">{user.phone || "未绑定"}</span>
                </ContentRow>
            </ContentOutline>

        </>
    );
}
