import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/portfolioData';

interface InfoSectionProps {
  onBackToHero: () => void;
  onCopy: (text: string, label: string) => void;
}

export const InfoSection: React.FC<InfoSectionProps> = ({
  onBackToHero,
  onCopy,
}) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('视觉设计 / 实习机会');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${DESIGNER_PROFILE.email}?subject=${encodeURIComponent(
    `[作品集联系] ${topic} - ${name || '访客'}`
  )}&body=${encodeURIComponent(
    `你好书妍：\n\n${message}\n\n联系方式：${contact}\n来自：${name}`
  )}`;

  return (
    <footer
      id="info"
      className="relative w-full overflow-hidden bg-[#0E763B] text-[#F7F4ED]"
      aria-labelledby="info-heading"
    >
      <div className="pointer-events-none absolute inset-0 riso-grain opacity-35" />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 pt-20 pb-12 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Closing Statement & Direct Contact */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs tracking-[0.14em] text-[#F7A6C8]">
              04. INFO / 联系与合作
            </p>
            <h2
              id="info-heading"
              className="mt-5 font-serif text-4xl sm:text-6xl leading-[1.12] tracking-tight text-balance"
            >
              期待下一场
              <br />
              有趣的视觉对话。
            </h2>
            <p className="mt-6 max-w-md text-sm leading-[1.85] text-[#F7F4ED]/82">
              目前开放视觉设计实习、展览与品牌主视觉合作、包装视觉设计及概念提案交流。欢迎直接发送邮件或添加微信，我通常会在 24 小时内回复。
            </p>

            <div className="mt-10 space-y-4">
              <button
                type="button"
                onClick={() => onCopy(DESIGNER_PROFILE.email, '邮箱')}
                className="group flex w-full max-w-md items-center justify-between border-b border-[#F7F4ED]/30 pb-3 text-left transition-colors hover:border-[#F7A6C8] cursor-pointer"
              >
                <span className="inline-flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#F7A6C8]" />
                  <span className="font-mono text-sm sm:text-base tracking-wide">
                    {DESIGNER_PROFILE.email}
                  </span>
                </span>
                <Copy className="h-4 w-4 text-[#F7F4ED]/65 transition-colors group-hover:text-[#F7A6C8]" />
              </button>

              <button
                type="button"
                onClick={() => onCopy(DESIGNER_PROFILE.phone, '手机号')}
                className="group flex w-full max-w-md items-center justify-between border-b border-[#F7F4ED]/30 pb-3 text-left transition-colors hover:border-[#F7A6C8] cursor-pointer"
              >
                <span className="inline-flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#F7A6C8]" />
                  <span className="font-mono text-sm sm:text-base tracking-wide tabular-nums">
                    {DESIGNER_PROFILE.phone}
                  </span>
                </span>
                <Copy className="h-4 w-4 text-[#F7F4ED]/65 transition-colors group-hover:text-[#F7A6C8]" />
              </button>

              <div className="flex items-center gap-3 pt-1 text-sm text-[#F7F4ED]/78">
                <MapPin className="h-4 w-4 text-[#F7A6C8]" />
                <span>中国美术学院 · {DESIGNER_PROFILE.city}</span>
              </div>
            </div>
          </div>

          {/* Right Minimal Editorial Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-[#FCFBF8] p-7 sm:p-10 text-[#17201B]">
              {submitted ? (
                <div className="flex min-h-[340px] flex-col items-start justify-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0E763B] text-[#F7F4ED]">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl text-[#17201B]">
                    已收到你的留言，谢谢 {name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#526058]">
                    当前为本地作品集预览版，留言已生成预览确认。你也可以点击下方按钮直接唤起邮件客户端发送至 {DESIGNER_PROFILE.email}。
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 bg-[#0E763B] px-5 py-2.5 text-xs font-medium text-[#F7F4ED] transition-colors hover:bg-[#0B5A2D]"
                    >
                      使用邮件客户端发送
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setContact('');
                        setMessage('');
                      }}
                      className="text-xs text-[#526058] underline underline-offset-4 hover:text-[#17201B] cursor-pointer"
                    >
                      再写一条
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl text-[#17201B]">
                      发起沟通 / 项目留言
                    </h3>
                    <p className="mt-1 text-xs text-[#526058]">
                      简单说明你的需求或机会，我们从一次轻松的交流开始。
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs text-[#526058]">称呼</span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="你的名字或团队"
                        className="mt-1.5 w-full border-b border-[#D2CCC0] bg-transparent py-2 text-sm text-[#17201B] placeholder:text-[#9AA59F] focus:border-[#0E763B] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs text-[#526058]">邮箱或微信</span>
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="方便回复的方式"
                        className="mt-1.5 w-full border-b border-[#D2CCC0] bg-transparent py-2 text-sm text-[#17201B] placeholder:text-[#9AA59F] focus:border-[#0E763B] focus:outline-none"
                      />
                    </label>
                  </div>

                  <div>
                    <span className="text-xs text-[#526058]">合作类型</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[
                        '视觉设计 / 实习机会',
                        '展览与主视觉',
                        '包装与品牌',
                        '交流合作',
                      ].map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={`px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                            topic === item
                              ? 'bg-[#0E763B] text-[#F7F4ED]'
                              : 'bg-[#EFEAE0] text-[#526058] hover:text-[#17201B]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="block">
                    <span className="text-xs text-[#526058]">留言内容</span>
                    <textarea
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="说说你正在进行的项目、职位或想法..."
                      className="mt-1.5 w-full resize-none border-b border-[#D2CCC0] bg-transparent py-2 text-sm text-[#17201B] placeholder:text-[#9AA59F] focus:border-[#0E763B] focus:outline-none"
                    />
                  </label>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-[#0E763B] px-6 py-2.5 text-xs font-medium tracking-wider text-[#F7F4ED] transition-colors hover:bg-[#0B5A2D] cursor-pointer"
                    >
                      发送留言
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={mailtoHref}
                      className="text-xs text-[#526058] underline underline-offset-4 hover:text-[#0E763B]"
                    >
                      直接发邮件
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Quiet Footer Row */}
        <div className="mt-20 flex flex-col gap-4 border-t border-[#F7F4ED]/20 pt-8 text-xs text-[#F7F4ED]/70 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-serif text-sm text-[#F7F4ED]">
              {DESIGNER_PROFILE.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>Visual Designer</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">© 2026 Jiang Shuyan</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={DESIGNER_PROFILE.redbookUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onCopy(DESIGNER_PROFILE.redbookId, '小红书号')}
              className="inline-flex items-center gap-1 hover:text-[#F7A6C8] transition-colors cursor-pointer"
            >
              <span>小红书号：{DESIGNER_PROFILE.redbookId}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onBackToHero}
              className="inline-flex items-center gap-1.5 font-mono text-[#F7F4ED] hover:text-[#F7A6C8] transition-colors cursor-pointer"
            >
              返回首屏
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
