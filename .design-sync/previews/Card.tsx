import React from "react";
import { Card, Heading, Text, Eyebrow, Button } from "@ggrigo/editorial-kit";

export function Default() {
  return (
    <Card style={{ maxWidth: 360 }}>
      <Eyebrow>// field manual</Eyebrow>
      <Heading level={3} size="sm" style={{ margin: "0.4rem 0 0.3rem" }}>
        An IBD Leaderboard backtest
      </Heading>
      <Text font="mono" size="sm" muted>
        Net roughly flat against a market that ran away.
      </Text>
      <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem" }}>
        <Button variant="primary" size="sm">
          Read piece
        </Button>
        <Button variant="secondary" size="sm">
          Source
        </Button>
      </div>
    </Card>
  );
}

export function Lined() {
  return (
    <Card variant="lined" style={{ maxWidth: 320 }}>
      <Eyebrow>Draft · /ibd-sim</Eyebrow>
      <Heading level={3} size="sm" style={{ margin: "0.25rem 0 0.2rem" }}>
        An IBD Leaderboard backtest
      </Heading>
      <Text font="mono" size="sm" muted>
        net roughly flat against a market
        <br />
        that ran away.
      </Text>
    </Card>
  );
}

export function Frame() {
  return (
    <Card variant="frame" style={{ maxWidth: 360 }}>
      <Heading level={3} size="md" italic>
        Olympia-warm
      </Heading>
      <Text font="mono" size="sm" style={{ opacity: 0.82, marginTop: "0.5rem" }}>
        The painted-steel body — cream keys, charcoal frame.
      </Text>
    </Card>
  );
}
