import Link from "next/link";

export default function About() {
  return (
    <div style={{ display: 'flex', gap: 10 }}>
      <h1>About</h1>
      <Link href="/blog/a">跳转blog-a页面</Link>
      <Link href={{ pathname: "/blog/b", query: { name: "张三" } }}>
        跳转blog-b并且传入参数
      </Link>
      <Link href="/blog/test" prefetch={true}>
        跳转blog-test
      </Link>
      <Link href="/concact" replace={true}>
        替换路由
      </Link>
    </div>
  );
}
