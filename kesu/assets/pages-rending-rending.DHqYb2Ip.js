import { X as _, c as a, z as c, L as d, f as e, a3 as f, o as g, a4 as h, w as i, g as l, a as m, y as n, h as o, a2 as p, Z as r, i as s, _ as t, M as u, b as x, a5 as y } from "./index-BIb7pfmt.js";
var b = uni.vk;
const w = t({
    data: () => ({
        info: {},
        companyid: "",
        show: !1,
        linker: "",
        mobile: "",
        tips: "",
        wechat: ""
    }),
    onLoad(t={}) {
        b = uni.vk,
        this.options = t || {},
        // 固定使用指定的企业链ID，忽略URL参数
        this.companyid = "92440106MAG0BNR6X0",
        this.init(t || {})
    },
    onReady() {},
    onShow() {},
    onHide() {},
    methods: {
        // 使用本地写死的数据，不再请求远程接口
        init(t = {}) {
            // 固定企业链ID
            this.companyid = "92440106MAG0BNR6X0";
            this.info = {
                // 企业简称
                company_jian: "肤丽颜",
                // 行业分类
                industry: "批发和零售业",
                // 企业类型
                ent_type: "个体工商户",
                // 企业成立日期
                start_date: "2025年10月13日",
                // 企业经营期限
                open_time: "2025年10月13日至无固定期限",
                // 经营范围
                scope: "经营范围包括日用品批发;日用品销售;保健食品（预包装）销售;食品互联网销售（仅销售预包装食品）;食品销售（仅销售预包装食品）;电子专用材料销售;互联网销售（除销售需要许可的商品）;电子产品销售;箱包销售;国内贸易代理;化妆品批发;日用百货销售;通讯设备销售;个人卫生用品销售;针纺织品销售;家居用品销售;汽车装饰用品销售;玩具、动漫及游艺用品销售;皮革制品销售;化妆品零售;美甲服务;服装服饰零售;鞋帽零售;体育用品及器材零售;日用家电零售;眼镜销售（不含隐形眼镜）;厨具卫具及日用杂品零售;礼品花卉销售;文具用品零售;五金产品零售;家具销售;茶具销售;办公用品销售;建筑装饰材料销售;珠宝首饰零售;个人互联网直播服务;网络技术服务;会议及展览服务;安全咨询服务;电子元器件零售;电子测量仪器销售;电子专用设备销售;广告制作;广告设计、代理;食品销售"
            };
        },
        // 投诉入口保留原样（如果不需要可改成提示）
        totousu() {
            b && b.navigateTo ? b.navigateTo("/pages/complaint/complaint?companyid=" + this.companyid) : alert("当前为演示页面，投诉入口不可用");
        },
        // 提交表单改为本地提示，不再请求后端
        toSubmit() {
            if (!this.mobile) {
                b && b.toast ? b.toast("请输入手机号", "error") : alert("请输入手机号");
                return;
            }
            const url = "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=32e64c9a-e55d-4a05-8822-c7b29f14130c";
            const content = [
                "### 📋 可信企业落地页 - 新企业申请",
                "",
                "**企业信息：**",
                `- 企业简称：${this.info.company_jian || "未填写"}`,
                `- 行业分类：${this.info.industry || "未填写"}`,
                `- 企业链ID：${this.companyid || "未填写"}`,
                "",
                "**联系人信息：**",
                `- 联系人：${this.linker || "未填写"}`,
                `- 手机号：${this.mobile || "未填写"}`,
                `- 微信号：${this.wechat || "未填写"}`,
                "",
                "**备注信息：**",
                `${this.tips || "无备注"}`,
                "",
                `> 提交时间：${new Date().toLocaleString("zh-CN")}`
            ].join("\n");
            const payload = {
                msgtype: "markdown",
                markdown: {
                    content
                }
            };
            fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json;charset=utf-8"
                },
                body: JSON.stringify(payload)
            }).then(t => t.json()).then(t => {
                if (t.errcode === 0) {
                    this.show = !1;
                    this.linker = "";
                    this.mobile = "";
                    this.wechat = "";
                    this.tips = "";
                    b && b.toast ? b.toast("提交成功，已发送到企业微信", "success") : alert("提交成功，已发送到企业微信");
                } else {
                    b && b.toast ? b.toast("提交失败：" + (t.errmsg || "未知错误"), "error") : alert("提交失败：" + (t.errmsg || "未知错误"));
                }
            }).catch(t => {
                console.error("Webhook发送失败:", t);
                b && b.toast ? b.toast("提交失败，请稍后重试", "error") : alert("提交失败，请稍后重试");
            });
        }
    }
}, [["render", function(t, b, w, k, V, B) {
    const F = e(l("up-gap"), o)
      , C = _
      , v = e(l("up-text"), n)
      , I = y
      , U = s
      , S = e(l("up-col"), d)
      , j = e(l("up-row"), u)
      , z = e(l("up-safe-bottom"), p)
      , A = e(l("up--input"), f)
      , q = e(l("up--textarea"), h)
      , D = e(l("up-button"), c)
      , L = e(l("up-popup"), r);
    return g(),
    a(U, {
        class: "rd_body"
    }, {
        default: i(( () => [m(F, {
            height: "25"
        }), m(U, {
            style: {
                display: "flex",
                "justify-content": "center",
                "align-items": "center",
                "flex-direction": "column"
            }
        }, {
            default: i(( () => [m(C, {
                src: "./kesu/assets/rd_title-Bwp9CDhO.png",
                style: {
                    height: "146px",
                    width: "auto"
                },
                mode: "heightFix"
            }), m(F, {
                height: "5"
            }), m(v, {
                align: "center",
                bold: !0,
                size: "24",
                color: "#3585E8",
                text: V.info.company_jian
            }, null, 8, ["text"]), m(U, {
                class: "tag"
            }, {
                default: i(( () => [m(C, {
                    src: "./kesu/assets/rd_icon-BUJOBCaC.png",
                    style: {
                        height: "15px",
                        width: "auto"
                    },
                    mode: "heightFix"
                }), m(I, null, {
                    default: i(( () => [x("已认定")])),
                    _: 1
                })])),
                _: 1
            }), m(U, {
                class: "line"
            })])),
            _: 1
        }), m(F, {
            height: "20"
        }), m(U, {
            class: "qiye_baseinfo"
        }, {
            default: i(( () => [m(v, {
                align: "left",
                bold: "",
                size: "18",
                text: "基本信息"
            }), m(F, {
                height: "20"
            }), m(j, {
                align: "top"
            }, {
                default: i(( () => [m(S, {
                    span: "3"
                }, {
                    default: i(( () => [m(v, {
                        align: "left",
                        type: "info",
                        text: "企业简称"
                    })])),
                    _: 1
                }), m(S, {
                    span: "8",
                    offset: "1"
                }, {
                    default: i(( () => [m(v, {
                        align: "left",
                        text: V.info.company_jian
                    }, null, 8, ["text"])])),
                    _: 1
                })])),
                _: 1
            }), m(F, {
                height: "20"
            }), m(j, {
                align: "top"
            }, {
                default: i(( () => [m(S, {
                    span: "3"
                }, {
                    default: i(( () => [m(v, {
                        align: "left",
                        type: "info",
                        text: "行业分类"
                    })])),
                    _: 1
                }), m(S, {
                    span: "8",
                    offset: "1"
                }, {
                    default: i(( () => [m(v, {
                        align: "left",
                        text: V.info.industry
                    }, null, 8, ["text"])])),
                    _: 1
                })])),
                _: 1
            }), m(F, {
                height: "20"
            }), m(j, {
                align: "top"
            }, {
                default: i(( () => [m(S, {
                    span: "3"
                }, {
                    default: i(( () => [m(v, {
                        align: "left",
                        type: "info",
                        text: "企业链ID"
                    })])),
                    _: 1
                }), m(S, {
                    span: "8",
                    offset: "1"
                }, {
                    default: i(( () => [m(v, {
                        align: "left",
                        lines: 2,
                        text: V.companyid.toUpperCase()
                    }, null, 8, ["text"])])),
                    _: 1
                })])),
                _: 1
            })])),
            _: 1
        }), m(F, {
            height: "20"
        }), m(U, {
            class: "qiye_detail"
        }, {
            default: i(( () => [m(v, {
                align: "left",
                bold: "",
                size: "18",
                text: "主体证件信息"
            }), m(F, {
                height: "20"
            }), m(j, {
                align: "top"
            }, {
                default: i(( () => [m(S, {
                    span: "3"
                }, {
                    default: i(( () => [m(v, {
                        align: "left",
                        type: "info",
                        text: "企业类型"
                    })])),
                    _: 1
                }), m(S, {
                    span: "8",
                    offset: "1"
                }, {
                    default: i(( () => [m(v, {
                        align: "left",
                        text: V.info.ent_type
                    }, null, 8, ["text"])])),
                    _: 1
                })])),
                _: 1
            }), m(F, {
                height: "20"
            }), m(j, {
                align: "top"
            }, {
                default: i(( () => [m(S, {
                    span: "3"
                }, {
                    default: i(( () => [m(v, {
                        align: "left",
                        type: "info",
                        text: "企业成立日期"
                    })])),
                    _: 1
                }), m(S, {
                    span: "8",
                    offset: "1"
                }, {
                    default: i(( () => [m(v, {
                        align: "left",
                        text: V.info.start_date
                    }, null, 8, ["text"])])),
                    _: 1
                })])),
                _: 1
            }), m(F, {
                height: "20"
            }), m(j, {
                align: "top"
            }, {
                default: i(( () => [m(S, {
                    span: "3"
                }, {
                    default: i(( () => [m(v, {
                        align: "left",
                        type: "info",
                        text: "企业经营期限"
                    })])),
                    _: 1
                }), m(S, {
                    span: "8",
                    offset: "1"
                }, {
                    default: i(( () => [m(v, {
                        align: "left",
                        text: V.info.open_time
                    }, null, 8, ["text"])])),
                    _: 1
                })])),
                _: 1
            }), m(F, {
                height: "20"
            }), m(v, {
                align: "left",
                type: "info",
                text: "经营范围"
            }), m(v, {
                align: "left",
                text: V.info.scope
            }, null, 8, ["text"])])),
            _: 1
        }), m(U, {
            class: "line"
        }), m(F, {
            height: "20"
        }), m(U, null, {
            default: i(( () => [m(v, {
                align: "left",
                type: "info",
                text: "企业认定说明"
            }), m(v, {
                align: "left",
                type: "info",
                text: "该企业已加入可信计划，完成“可信企业”认定。该认定并非企业微信官方和政府相关机构的认定。仅为我司发起的可信计划认定。认定标准以国家企业公示信息中企业主体的存续状态为准，该认定状态为一次性，并不会定期更新。\r\n该认定网页信息，仅仅作为企业信息的展示，该企业微信主体的所有行为并不因认定成功而具备真实性与合法性，敬请留意甄别。\r\n若此企业信息侵犯了你的组织名称，商标等合法权益，请通过合法途径进行投诉"
            })])),
            _: 1
        }), m(F, {
            height: "20"
        }), 
        // 临时隐藏"我也要加入可信企业"按钮，等webhook改好后恢复
        // 恢复时取消下面的注释，删除这行注释即可：
        // m(v, { align: "center", color: "#5ABB56", text: "我也要加入可信企业", suffixIcon: "arrow-right", iconStyle: "color:#5ABB56;", bold: "", onClick: b[0] || (b[0] = t => V.show = !0) }), 
        m(F, {
            height: "50"
        }), m(z), m(L, {
            show: V.show,
            mode: "center",
            round: "8",
            onClose: b[5] || (b[5] = t => V.show = !1),
            customStyle: {
                width: "80%",
                overflow: "hidden"
            }
        }, {
            default: i(( () => [m(U, {
                style: {
                    height: "20px",
                    "background-color": "#5ABB56",
                    padding: "20rpx 0"
                }
            }, {
                default: i(( () => [m(v, {
                    align: "center",
                    color: "#FFFFFF",
                    text: "填写负责人联系信息",
                    bold: ""
                })])),
                _: 1
            }), m(U, {
                style: {
                    padding: "30rpx"
                }
            }, {
                default: i(( () => [m(A, {
                    placeholder: "您的称呼",
                    border: "surround",
                    prefixIcon: "account-fill",
                    modelValue: V.linker,
                    "onUpdate:modelValue": b[1] || (b[1] = t => V.linker = t)
                }, null, 8, ["modelValue"]), m(F, {
                    height: "10"
                }), m(A, {
                    placeholder: "您的电话(必填)",
                    border: "surround",
                    prefixIcon: "phone-fill",
                    modelValue: V.mobile,
                    "onUpdate:modelValue": b[2] || (b[2] = t => V.mobile = t)
                }, null, 8, ["modelValue"]), m(F, {
                    height: "10"
                }), m(A, {
                    placeholder: "您的微信号(推荐)",
                    border: "surround",
                    prefixIcon: "weixin-fill",
                    modelValue: V.wechat,
                    "onUpdate:modelValue": b[3] || (b[3] = t => V.wechat = t)
                }, null, 8, ["modelValue"]), m(F, {
                    height: "10"
                }), m(q, {
                    modelValue: V.tips,
                    "onUpdate:modelValue": b[4] || (b[4] = t => V.tips = t),
                    placeholder: "备注留言"
                }, null, 8, ["modelValue"]), m(F, {
                    height: "10"
                }), m(D, {
                    text: "立即提交",
                    onClick: B.toSubmit,
                    color: "#5ABB56"
                }, null, 8, ["onClick"])])),
                _: 1
            })])),
            _: 1
        }, 8, ["show"])])),
        _: 1
    })
}
], ["__scopeId", "data-v-e8f88539"]]);
export { w as default };

